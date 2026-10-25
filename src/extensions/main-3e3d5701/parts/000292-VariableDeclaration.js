var mhe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        hhe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const fhe = (0, pe.h)("@anysphere/agent:user-message-action");
      function ghe(e, t) {
        const r = t.simulatedMessageMetadata?.interactionResponse,
          n = r?.response?.result;
        if (!0 !== t.isSimulatedMsg || t.simulatedMsgReason !== L.c_h.INTERACTION_RESPONSE || void 0 === r || "" === r.interactionId || "askQuestionInteractionResponse" !== n?.case) return;
        const s = n.value.result;
        if ("rejected" === s?.result.case) e.set(r.interactionId, s);else if ("success" === s?.result.case) {
          const t = s.result.value.answers,
            n = s._privacyMode,
            o = new Set(t.map(e => e.questionId)),
            i = [...new Set(r.skippedQuestionIds)].filter(e => !o.has(e)).map(e => function (e, t) {
              return {
                questionId: "",
                selectedOptionIds: [],
                freeformText: bt("", Ye.CODE, "freeform_text", e),
                ...t,
                _privacyMode: e
              };
            }(n, {
              questionId: e
            }));
          e.set(r.interactionId, 0 === i.length ? s : function (e, t) {
            return {
              result: {
                case: void 0,
                value: void 0
              },
              ...t,
              _privacyMode: e
            };
          }(n, {
            result: {
              case: "success",
              value: Ym(n, {
                answers: [...t, ...i]
              })
            }
          }));
        }
      }
      function yhe(e, t, r) {
        try {
          t?.(r);
        } catch (t) {
          fhe.warn(e, "Failed to record initial checkpoint outcome", {
            error: t
          });
        }
      }
      const whe = (0, te.v5)("agent.ttft.conversationInitMs", {
        description: "Time for initializeConversation (system prompt, rules, turn creation)"
      });
      function vhe(e, t) {
        whe.histogram(e, t), e.get(Gd)?.(t);
      }
      const _he = (0, te.v5)("agent.ttft.getRequestContextMs", {
          description: "Time to resolve the request context (may call executor)"
        }),
        bhe = (0, te.v5)("agent.ttft.prependedMessagesMs", {
          description: "Time to process prepended user messages (sendUpdate + createAgentTurn per message)",
          labelNames: ["count"]
        }),
        She = (0, te.v5)("agent.ttft.systemPromptGenerationMs", {
          description: "Time for system prompt generation, UserInfo, tool generation, and message assembly"
        }),
        khe = (0, te.v5)("agent.ttft.createMainTurnMs", {
          description: "Time for the main stateHandler.createAgentTurn call (includes processSelectedContext)",
          labelNames: ["overlap_pre_turn_state_snapshot"]
        }),
        xhe = (0, te.v5)("agent.ttft.postTurnStateMs", {
          description: "Time for optional computeNewStructure + onStateUpdate after turn creation"
        });
      function Ehe(e) {
        const t = e[0];
        if ("user" === t?.role) return n7(t.providerOptions?.cursor?.userInfoSummarizationEpoch);
      }
      function Ihe(e) {
        const t = e[0];
        if ("user" !== t?.role) return;
        const r = t.providerOptions?.cursor?.userInfoTeamRulesFingerprint;
        return "string" == typeof r ? r : void 0;
      }
      function The(e) {
        const t = e[0];
        if ("user" !== t?.role) return;
        const r = t.providerOptions?.cursor?.userInfoAgentSkillsFingerprint;
        return "string" == typeof r ? r : void 0;
      }
      function Che(e) {
        return e?.match(/<memory_context>[\s\S]*?<\/memory_context>/u)?.[0];
      }
      function Phe(e) {
        const t = /^data:image\/[^;,]+;base64,(.*)$/iu.exec(e);
        return t?.[1];
      }
      function Ahe(e) {
        const t = [];
        for (const s of e) switch (s.content.case) {
          case "text":
            t.push({
              type: "text",
              text: s.content.value.text
            });
            break;
          case "image":
            t.push({
              type: "image",
              image: (r = s.content.value.data, n = s.content.value.mimeType, void 0 !== Phe(r) || void 0 === n ? r : `data:${n};base64,${r}`),
              mimeType: s.content.value.mimeType
            });
            break;
          case void 0:
            break;
          default:
            return s.content;
        }
        var r, n;
        return t;
      }
      function Rhe(e) {
        const t = [],
          r = [];
        for (const s of e) switch (s.content.case) {
          case "text":
            r.push(s.content.value.text), t.push({
              type: "text",
              text: s.content.value.text
            });
            break;
          case "image":
            t.push({
              type: "image",
              data: (n = s.content.value.data, Phe(n) ?? n),
              mimeType: s.content.value.mimeType
            });
            break;
          case void 0:
            break;
          default:
            return s.content;
        }
        var n;
        return {
          result: r.length > 0 ? r.join("\n") : void 0,
          experimentalContent: t
        };
      }
      function Mhe(e) {
        const t = [];
        for (const r of e) switch (r.content.case) {
          case "text":
            t.push({
              type: "text",
              text: r.content.value.text
            });
            break;
          case "reasoning":
            t.push({
              type: "reasoning",
              text: r.content.value.text,
              signature: r.content.value.signature
            });
            break;
          case "redactedReasoning":
            t.push({
              type: "redacted-reasoning",
              data: r.content.value.data
            });
            break;
          case "toolCall":
            t.push({
              type: "tool-call",
              toolCallId: r.content.value.toolCallId,
              toolName: r.content.value.toolName,
              args: JSON.parse(r.content.value.argsJson)
            });
            break;
          case void 0:
            break;
          default:
            return r.content;
        }
        return 0 === t.length ? "" : 1 === t.length && "text" === t[0]?.type ? t[0].text : t;
      }
      function Jhe(e, t, r = new Set()) {
        const n = function (e) {
          if (void 0 === e) return [];
          const t = [];
          for (const r of e.messages) switch (r.message.case) {
            case "user":
              t.push({
                role: "user",
                content: Ahe(r.message.value.content)
              });
              break;
            case "assistant":
              t.push({
                role: "assistant",
                content: Mhe(r.message.value.content)
              });
              break;
            case "tool":
              {
                const {
                    toolCallId: e,
                    toolName: n,
                    content: s,
                    isError: o
                  } = r.message.value,
                  {
                    result: i,
                    experimentalContent: a
                  } = Rhe(s);
                t.push({
                  role: "tool",
                  content: [{
                    type: "tool-result",
                    toolCallId: e,
                    toolName: n,
                    result: i,
                    experimental_content: a,
                    ...(void 0 !== o && {
                      isError: o
                    })
                  }]
                });
                break;
              }
            case void 0:
              break;
            default:
              return r.message;
          }
          return t;
        }(void 0 === e ? void 0 : qU(e, Xe.UNSAFE_ALWAYS_ALLOWED)).filter(e => !function (e, t) {
          return 0 !== t.size && "string" != typeof e.content && e.content.some(e => ("tool-call" === e.type || "tool-result" === e.type) && t.has(e.toolCallId));
        }(e, r));
        return Dt(n, t);
      }
      function Ohe(e) {
        const t = e.providerOptions?.cursor?.pendingToolCallStartedAtMs;
        if ("number" == typeof t && Number.isFinite(t)) return Math.max(0, Date.now() - t);
      }
      function Bhe(e) {
        return void 0 !== e ? ` after ${e}ms` : "";
      }
      function Dhe(e) {
        const t = (r = e.toolCallId, fpe.get(r));
        var r;
        if (wpe(e.toolCallId), void 0 === t) return "Error: Shell command was interrupted before it completed. It may still be running.";
        const n = Bhe(e.elapsedMs);
        if (0 === t.length) return `Error: Shell command was interrupted by the user${n} before it completed.`;
        return `Error: Shell command was interrupted by the user${n} before it completed.\n\n${$K(t, {
          heading: "Output collected before interruption",
          truncatedSuffix: " (truncated)"
        })}`;
      }
      function qhe(e) {
        switch (e.toolIdentifier) {
          case "AWAIT":
            return function (e) {
              return `Error: Await was interrupted by the user${Bhe(e)}.`;
            }(e.elapsedMs);
          case "SHELL":
            return Dhe({
              toolCallId: e.toolCallId,
              elapsedMs: e.elapsedMs
            });
          default:
            return `Error: ${e.toolName} was interrupted by the user${Bhe(e.elapsedMs)} before it completed.`;
        }
      }
      function Nhe(e) {
        if (void 0 === e.resolution) return;
        const t = JU(e.resolution, Xe.UNSAFE_ALWAYS_ALLOWED).resolution;
        switch (t.case) {
          case "shellResult":
            {
              const r = t.value;
              return r.terminalsFolder ??= e.terminalsFolder, {
                result: GK(r, {
                  autoBackgroundedForInterruption: !0
                }),
                isError: "success" !== r.result.case
              };
            }
          case "taskResult":
            return {
              result: Rme(t.value),
              isError: "error" === t.value.result.case
            };
          case void 0:
            return;
          default:
            return t;
        }
      }
      function Fhe(e, t) {
        return t[e]?.toolIdentifier ?? "other";
      }